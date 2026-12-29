import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "エレザード" },
	illustrator: "SATOSHI NAKAI",
	category: "Pokemon",
	hp: 110,
	types: ["Lightning"],

	description: { ja: "かつて 滅びた 砂漠の 国で 大事に されていた。 財宝と ともに ガラル地方へ やってきた。" },
	stage: "Stage1",
	evolveFrom: { ja: "エリキテル" },

	attacks: [
		{
			name: { ja: "かいでんぱ" },
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手の場のポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "かみなり" },
			damage: 120,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481864,
				tcgplayer: 594941,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [695],
}

export default card
