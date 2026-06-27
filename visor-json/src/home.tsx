import { useState } from 'react'
import { Button, Upload } from 'antd'
import Card from 'antd/es/card'


export default function Home() {
  const [jsonData, setJsonData] = useState<any>(null)

  const uploadProps = {
    beforeUpload: (file: any) => {
      const reader = new FileReader()

      reader.onload = (e) => {
        try {
          const result = JSON.parse(e.target?.result as string)
          setJsonData(result)
        } catch {
          alert('JSON inválido')
        }
      }

      reader.readAsText(file)
      return false
    },
  }
return (
  <div style={{ maxWidth: 1000, margin: '0 auto' }}>
    <Card title="Cargar JSON" style={{ marginBottom: 20 }}>
      <Upload {...uploadProps} showUploadList={false}>
        <Button type="primary">Seleccionar archivo</Button>
      </Upload>
    </Card>

    <Card title="Resultado">
      {!jsonData ? (
        <p>No has cargado ningún JSON todavía.</p>
      ) : (
        <>
          {/* Encabezado */}
          {jsonData.encabezado && (
            <>
              <h2>Información General</h2>

              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  marginBottom: 30,
                }}
              >
                <tbody>
                  {Object.entries(jsonData.encabezado).map(([key, value]) => (
                    <tr key={key}>
                      <td
                        style={{
                          border: "1px solid #ddd",
                          padding: 8,
                          fontWeight: "bold",
                          width: "35%",
                        }}
                      >
                        {key}
                      </td>

                      <td
                        style={{
                          border: "1px solid #ddd",
                          padding: 8,
                        }}
                      >
                        {String(value)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {/* Detalles */}
          {jsonData.detalles && (
            <>
              <h2>Empleados</h2>

              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  marginBottom: 30,
                }}
              >
                <thead>
                  <tr>
                    {Object.keys(jsonData.detalles[0]).map((key) => (
                      <th
                        key={key}
                        style={{
                          border: "1px solid #ddd",
                          padding: 10,
                          background: "#1677ff",
                          color: "white",
                        }}
                      >
                        {key}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {jsonData.detalles.map((item: any, index: number) => (
                    <tr
                      key={index}
                      style={{
                        background:
                          index % 2 === 0 ? "#fafafa" : "white",
                      }}
                    >
                      {Object.values(item).map((valor: any, i) => (
                        <td
                          key={i}
                          style={{
                            border: "1px solid #ddd",
                            padding: 8,
                            textAlign: "center",
                          }}
                        >
                          {String(valor)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {/* Sumario */}
          {jsonData.sumario && (
            <>
              <h2>Totales</h2>

              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                }}
              >
                <tbody>
                  {Object.entries(jsonData.sumario).map(([key, value]) => (
                    <tr key={key}>
                      <td
                        style={{
                          border: "1px solid #ddd",
                          padding: 8,
                          fontWeight: "bold",
                          width: "35%",
                        }}
                      >
                        {key}
                      </td>

                      <td
                        style={{
                          border: "1px solid #ddd",
                          padding: 8,
                        }}
                      >
                        {String(value)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </>
      )}
    </Card>
  </div>
)
}