import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ガーディ" },
	illustrator: "Ryota Murayama",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "自分より 強くて 大きな 相手にも 恐れずに 立ち向かう 勇敢で 頼もしい 性格。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かぎわける" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分のトラッシュから好きなカードを1枚選び、相手に見せて、手札に加える。" },
		},
		{
			name: { ja: "ほのおのツメ" },
			damage: 60,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570197 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [58],
}

export default card
