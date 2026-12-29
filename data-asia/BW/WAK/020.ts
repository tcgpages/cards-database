import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "ボルトロス" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 100,
	types: ["Lightning"],

	description: { ja: "大空を 飛びまわりながら あちこちに カミナリを 落として 山火事を 起こすので 嫌われる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "マッハひこう" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
		{
			name: { ja: "フラッシュボルト" },
			damage: 80,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「フラッシュボルト」を使えない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567922 },
		},
	],
	rarity: "None",
	dexId: [642],
}

export default card
