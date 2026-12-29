import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "ツンベアー" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "北の 冷たい 海を 好む。 口から 吐きだした 息を凍らせ 海の上に 道をつくり 歩く。" },
	stage: "Stage1",
	evolveFrom: { ja: "クマシュン" },

	attacks: [
		{
			name: { ja: "かまくらがため" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンのにげるために必要なエネルギーの数×20ダメージを追加。" },
		},
		{
			name: { ja: "マウンテンフォール" },
			damage: "80+",
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "場にスタジアムが出ているなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562711,
				tcgplayer: 605529,
			},
		},
	],
	rarity: "None",
	dexId: [614],
}

export default card
