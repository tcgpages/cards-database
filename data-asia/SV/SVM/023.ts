import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ヒノヤコマ" },
	illustrator: "kurumitsu",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "虫ポケモンが 潜んでいそうな 草むらに 火の粉を まき散らして 飛び出してきたところを 捕まえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤヤコマ" },

	attacks: [
		{
			name: { ja: "ヒートダイブ" },
			damage: 50,
			cost: ["Fire"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801250,
				tcgplayer: 630177,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [662],
}

export default card
