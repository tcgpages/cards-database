import { Card } from "../../../interfaces"
import Set from "../S8a-P"

const card: Card = {
	set: Set,
	name: { ja: "R団のサンダー" },
	illustrator: "Shin-ichi Yoshida",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],
	stage: "Basic",
	level: "34",

	attacks: [
		{
			name: { ja: "プラズマ" },
			damage: 20,
			cost: ["Lightning"],
			effect: { ja: "自分のトラッシュに「雷」エネルギーカードがあれば、1枚取り出して、自分につける。" },
		},
		{
			name: { ja: "エレクトロバーン" },
			damage: 70,
			cost: ["Lightning", "Lightning", "Lightning", "Colorless"],
			effect: { ja: "自分にも、自分についている「雷」エネルギーカードの数×10ダメージ。" },
		},
	],

	weaknesses: [],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594625 },
		},
	],
	rarity: "Classic Collection",
	dexId: [145],
}

export default card
