import React, { useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import { Notification, NotificationType } from '../types';

// A helper to create Lucide icons from the global object
const Icon = ({ name, ...props }: { name: string, [key: string]: any }) => {
  if (!window.lucide || !window.lucide[name]) return null;
  const LucideIcon = React.createElement(window.lucide[name], props);
  return LucideIcon;
};

const getNotificationAppearance = (type: NotificationType) => {
    switch(type) {
        case NotificationType.MENTORING_REQUEST:
            return { name: 'BookUser', color: 'bg-blue-500', borderColor: 'border-blue-500' };
        case NotificationType.MENTORING_ACCEPTED:
            return { name: 'CheckCircle', color: 'bg-green-500', borderColor: 'border-green-500' };
        case NotificationType.MENTORING_REJECTED:
            return { name: 'XCircle', color: 'bg-red-500', borderColor: 'border-red-500' };
        case NotificationType.EVENT_RSVP:
            return { name: 'CalendarCheck', color: 'bg-purple-500', borderColor: 'border-purple-500' };
        case NotificationType.CONNECTION_REQUEST:
            return { name: 'Users', color: 'bg-indigo-500', borderColor: 'border-indigo-500' };
        case NotificationType.JOB_POSTING:
            return { name: 'Briefcase', color: 'bg-cyan-500', borderColor: 'border-cyan-500' };
        case NotificationType.RESEARCH_OPPORTUNITY_POSTING:
            return { name: 'FlaskConical', color: 'bg-teal-500', borderColor: 'border-teal-500' };
        case NotificationType.RESOURCE_POSTING:
            return { name: 'BookText', color: 'bg-orange-500', borderColor: 'border-orange-500' };
        default:
            return { name: 'Bell', color: 'bg-gray-500', borderColor: 'border-gray-500' };
    }
}

const formatTimeAgo = (isoDate: string) => {
    const date = new Date(isoDate);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";
    return Math.floor(seconds) + " seconds ago";
}

const NotificationItem: React.FC<{notification: Notification}> = ({ notification }) => {
    const { markNotificationAsRead, deleteNotification, handleMentoringResponse } = useAuth();
    const appearance = getNotificationAppearance(notification.type);
    
    const fromUserName = notification.fromUser?.name || 'System';
    const fromUserImage = notification.fromUser?.profilePhotoUrl || 'https://i.pravatar.cc/40';

    return (
        <li className={`p-4 flex items-start space-x-4 transition-colors border-l-4 ${appearance.borderColor} ${!notification.isRead ? 'bg-blue-50' : 'hover:bg-gray-50'}`}>
            <div className="relative flex-shrink-0">
                <img className="h-10 w-10 rounded-full" src={fromUserImage} alt={fromUserName} />
                <span className={`absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full ${appearance.color} text-white ring-2 ring-white`}>
                    <Icon name={appearance.name} className="h-3 w-3" />
                </span>
            </div>
            <div className="flex-1 min-w-0">
                 <p className="text-sm text-gray-800">
                    <span className="font-semibold">{fromUserName}</span> {notification.message}
                </p>
                <p className="text-xs text-gray-500 mt-1">{formatTimeAgo(notification.createdAt)}</p>

                {/* Action Buttons */}
                {notification.type === NotificationType.MENTORING_REQUEST && !notification.isRead && (
                    <div className="mt-3 flex items-center space-x-2">
                        <Button size="sm" className="bg-green-500 hover:bg-green-600" onClick={() => handleMentoringResponse(notification, true)}>
                            <Icon name="Check" className="h-4 w-4 mr-1" />
                            Accept
                        </Button>
                        <Button size="sm" variant="secondary" onClick={() => handleMentoringResponse(notification, false)}>
                            <Icon name="X" className="h-4 w-4 mr-1" />
                            Decline
                        </Button>
                    </div>
                )}
            </div>
            <div className="flex items-center space-x-2">
                {!notification.isRead && (
                    <button onClick={() => markNotificationAsRead(notification._id)} className="h-2.5 w-2.5 rounded-full bg-primary-500 hover:bg-primary-600" title="Mark as Read"></button>
                )}
                 <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-gray-700" onClick={() => deleteNotification(notification._id)} title="Dismiss notification">
                    <Icon name="X" className="h-4 w-4" />
                </Button>
            </div>
        </li>
    );
};

const NotificationGroup: React.FC<{title: string, notifications: Notification[]}> = ({ title, notifications }) => (
    <div>
        <h3 className="text-sm font-semibold text-gray-500 px-4 py-2 bg-gray-100">{title}</h3>
        <ul className="divide-y divide-gray-200">
            {notifications.map(notif => <NotificationItem key={notif._id} notification={notif} />)}
        </ul>
    </div>
)


const Notifications: React.FC = () => {
    const { notifications, markAllNotificationsAsRead } = useAuth();

    const groupedNotifications = useMemo(() => {
        const groups: { today: Notification[], thisWeek: Notification[], older: Notification[] } = { today: [], thisWeek: [], older: [] };
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const oneWeekAgo = new Date(today);
        oneWeekAgo.setDate(today.getDate() - 7);

        [...notifications].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).forEach(notif => {
            const notifDate = new Date(notif.createdAt);
            if (notifDate >= today) {
                groups.today.push(notif);
            } else if (notifDate >= oneWeekAgo) {
                groups.thisWeek.push(notif);
            } else {
                groups.older.push(notif);
            }
        });
        return groups;
    }, [notifications]);
    
    const unreadCount = notifications.filter(n => !n.isRead).length;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
                    <p className="mt-1 text-gray-600">You have {unreadCount} unread notifications.</p>
                </div>
                <Button variant="outline" size="sm" onClick={markAllNotificationsAsRead} disabled={unreadCount === 0}>
                    <Icon name="CheckCheck" className="h-4 w-4 mr-2"/>
                    Mark all as read
                </Button>
            </div>

            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                {notifications.length > 0 ? (
                    <div>
                        {groupedNotifications.today.length > 0 && <NotificationGroup title="Today" notifications={groupedNotifications.today} />}
                        {groupedNotifications.thisWeek.length > 0 && <NotificationGroup title="This Week" notifications={groupedNotifications.thisWeek} />}
                        {groupedNotifications.older.length > 0 && <NotificationGroup title="Older" notifications={groupedNotifications.older} />}
                    </div>
                ) : (
                    <div className="text-center p-12">
                        <Icon name="BellOff" className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium text-gray-900">No new notifications</h3>
                        <p className="mt-1 text-sm text-gray-600">You're all caught up!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Notifications;