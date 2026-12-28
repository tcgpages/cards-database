import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ヤンヤンマ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "高速で 羽を 羽ばたかせると 衝撃波が 発生して まわりの 窓ガラスが 割れていく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とんぼがえり" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "のぞむなら、このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "カッターウインド" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571988 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [193],
}

export default card
