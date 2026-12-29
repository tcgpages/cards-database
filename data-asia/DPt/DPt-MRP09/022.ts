import { Card } from "../../../interfaces"
import Set from "../DPt-MRP09"

const card: Card = {
	set: Set,
	name: { ja: "アルセウス" },
	illustrator: "Takahiro Yamashita",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],
	stage: "Basic",
	level: 100,

	attacks: [
		{
			name: { ja: "さばきのつぶて" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のエネルギーをすべてトラッシュし、相手のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 613746 },
		},
	],
	rarity: "None",
	dexId: [493],
}

export default card
