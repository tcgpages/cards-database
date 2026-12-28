import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "グライガー" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "いつもは 崖に 張りついている。 獲物を見つけると 羽を広げ 風に乗り 襲いかかってくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "れんぞくいわなげ" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564003,
				tcgplayer: 603576,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564003 },
		},
	],
	rarity: "Common",
	dexId: [207],
}

export default card
