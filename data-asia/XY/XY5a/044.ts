import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ホルード" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],

	description: { ja: "ショベルカー並みの パワーの 耳で 硬い 岩盤も コナゴナ。 穴を 掘り終えると ダラダラと 過ごす。" },
	stage: "Stage1",
	evolveFrom: { ja: "ホルビー" },

	attacks: [
		{
			name: { ja: "みみでほる" },
			cost: ["Fighting"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数ぶん、相手の山札をトラッシュする。" },
		},
		{
			name: { ja: "ぶちかます" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563878,
				tcgplayer: 603658,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563878,
				tcgplayer: 603658,
			},
		},
	],
	rarity: "Common",
	dexId: [660],
}

export default card
