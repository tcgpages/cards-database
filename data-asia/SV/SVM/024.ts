import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ファイアロー" },
	illustrator: "Nisota Niso",
	category: "Pokemon",
	hp: 150,
	types: ["Fire"],

	description: { ja: "飛翔力は トップクラス。 １００キロ以上の 獲物を 掴んだまま 楽々 飛びまわる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ヒノヤコマ" },

	attacks: [
		{
			name: { ja: "わしづかみ" },
			damage: 50,
			cost: ["Fire"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
		{
			name: { ja: "れっかのかぜ" },
			damage: "70+",
			cost: ["Fire"],
			effect: { ja: "このポケモンにダメカンがのっているなら、90ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801251,
				tcgplayer: 630178,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [663],
}

export default card
