import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MetricCard } from "@/components/admin/MetricCard";
import {
  Database,
  Activity,
  Clock,
  CheckCircle,
  AlertTriangle,
  Users,
  ShoppingCart,
  Package,
  BarChart3,
  Pause,
  Play
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";
import { mockDatabaseOperations, type DatabaseOperation } from "@/data/mockData";

export default function DatabaseOperations() {
  const [operations, setOperations] = useState<DatabaseOperation[]>(mockDatabaseOperations);
  const [isLive, setIsLive] = useState(true);

  // Simulate real-time database operations
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      const collections = ['products', 'users', 'orders', 'analytics'] as const;
      const operationTypes = ['CREATE', 'READ', 'UPDATE', 'DELETE'] as const;
      const triggers = ['chatbot', 'admin', 'user'] as const;

      const newOperation: DatabaseOperation = {
        id: `db_${Date.now()}`,
        operation: operationTypes[Math.floor(Math.random() * operationTypes.length)],
        collection: collections[Math.floor(Math.random() * collections.length)],
        executionTime: Math.floor(Math.random() * 200) + 5,
        timestamp: new Date(),
        triggeredBy: triggers[Math.floor(Math.random() * triggers.length)],
        details: {
          query: 'SELECT * FROM table WHERE id = ?',
          affectedRows: Math.floor(Math.random() * 10) + 1
        },
        status: Math.random() > 0.05 ? 'success' : 'error'
      };

      setOperations(prev => [newOperation, ...prev.slice(0, 99)]);
    }, 2000);

    return () => clearInterval(interval);
  }, [isLive]);

  const getOperationColor = (operation: string) => {
    switch (operation) {
      case 'CREATE': return 'bg-success/10 text-success border-success';
      case 'READ': return 'bg-primary/10 text-primary border-primary';
      case 'UPDATE': return 'bg-warning/10 text-warning border-warning';
      case 'DELETE': return 'bg-destructive/10 text-destructive border-destructive';
      default: return 'bg-muted/10 text-muted-foreground border-muted';
    }
  };

  const getCollectionIcon = (collection: string) => {
    switch (collection) {
      case 'products': return Package;
      case 'users': return Users;
      case 'orders': return ShoppingCart;
      case 'analytics': return BarChart3;
      default: return Database;
    }
  };

  const getTriggerColor = (trigger: string) => {
    switch (trigger) {
      case 'chatbot': return 'bg-primary/10 text-primary';
      case 'admin': return 'bg-secondary/10 text-secondary';
      case 'user': return 'bg-success/10 text-success';
      default: return 'bg-muted/10 text-muted-foreground';
    }
  };

  // Calculate metrics
  const totalOperations = operations.length;
  const successRate = (operations.filter(op => op.status === 'success').length / totalOperations * 100).toFixed(1);
  const avgExecutionTime = Math.round(operations.reduce((acc, op) => acc + op.executionTime, 0) / totalOperations);
  const operationsPerSecond = Math.round(totalOperations / 60); // Mock calculation

  // Mock performance data
  const performanceData = [
    { time: '00:00', operations: 45, avgTime: 23 },
    { time: '04:00', operations: 32, avgTime: 18 },
    { time: '08:00', operations: 89, avgTime: 34 },
    { time: '12:00', operations: 124, avgTime: 28 },
    { time: '16:00', operations: 98, avgTime: 25 },
    { time: '20:00', operations: 112, avgTime: 31 },
    { time: '24:00', operations: 67, avgTime: 22 }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Database Operations</h1>
          <p className="text-muted-foreground">Real-time monitoring of MongoDB operations</p>
        </div>
        <Button
          variant={isLive ? "walmart" : "outline"}
          onClick={() => setIsLive(!isLive)}
          className="gap-2"
        >
          {isLive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {isLive ? "Live" : "Paused"}
        </Button>
      </div>

      {/* Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <MetricCard
          title="Total Operations"
          value={totalOperations}
          icon={Database}
          trend={{ value: 12, direction: "up" }}
          color="primary"
        />
        <MetricCard
          title="Operations/sec"
          value={operationsPerSecond}
          icon={Activity}
          trend={{ value: 8, direction: "up" }}
          color="secondary"
        />
        <MetricCard
          title="Success Rate"
          value={`${successRate}%`}
          icon={CheckCircle}
          trend={{ value: 2, direction: "up" }}
          color="success"
        />
        <MetricCard
          title="Avg Execution Time"
          value={`${avgExecutionTime}ms`}
          icon={Clock}
          trend={{ value: -5, direction: "down" }}
          color="warning"
        />
      </div>

      {/* Performance Chart */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            Database Performance (24h)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="operations"
                stroke="#004CDB"
                fill="#004CDB"
                fillOpacity={0.1}
                name="Operations"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="avgTime"
                stroke="#FFC220"
                strokeWidth={2}
                name="Avg Time (ms)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Operations Log */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-success animate-pulse" />
            Live Operations Log ({operations.length} operations)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 max-h-[600px] overflow-y-auto">
            {operations.map((operation) => {
              const CollectionIcon = getCollectionIcon(operation.collection);
              
              return (
                <div key={operation.id} className="flex items-center gap-4 p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex-shrink-0">
                    <CollectionIcon className="w-5 h-5 text-muted-foreground" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge 
                        variant="outline" 
                        className={getOperationColor(operation.operation)}
                      >
                        {operation.operation}
                      </Badge>
                      <span className="font-medium text-sm capitalize">
                        {operation.collection}
                      </span>
                      <Badge 
                        variant="outline" 
                        className={getTriggerColor(operation.triggeredBy)}
                      >
                        {operation.triggeredBy}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Execution: {operation.executionTime}ms</span>
                      <span>{operation.timestamp.toLocaleTimeString()}</span>
                      {operation.details.affectedRows && (
                        <span>Rows: {operation.details.affectedRows}</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex-shrink-0">
                    {operation.status === 'success' ? (
                      <CheckCircle className="w-5 h-5 text-success" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-destructive" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Collection Statistics */}
      <div className="grid gap-4 md:grid-cols-4">
        {['products', 'users', 'orders', 'analytics'].map((collection) => {
          const collectionOps = operations.filter(op => op.collection === collection);
          const CollectionIcon = getCollectionIcon(collection);
          
          return (
            <Card key={collection}>
              <CardContent className="pt-4">
                <div className="flex items-center gap-3">
                  <CollectionIcon className="w-8 h-8 text-primary" />
                  <div>
                    <p className="text-lg font-bold capitalize">{collection}</p>
                    <p className="text-sm text-muted-foreground">
                      {collectionOps.length} operations
                    </p>
                    <p className="text-xs text-success">
                      {((collectionOps.filter(op => op.status === 'success').length / collectionOps.length) * 100).toFixed(0)}% success
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}