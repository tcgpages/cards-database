import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,
	name: { ja: "パッチラゴンV" },
	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 220,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "たいこのくちばし" },
			damage: 30,
			cost: ["Lightning"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、手札からエネルギーを出してつけられない。" },
		},
		{
			name: { ja: "マウンテンスイング" },
			damage: 180,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "自分の山札を上から3枚トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570437 },
		},
	],
	regulationMark: "E",
	rarity: "Ultra Rare",
	dexId: [880],
}

export default card
