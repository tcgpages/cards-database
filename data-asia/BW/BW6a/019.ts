import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "マンムー" },
	illustrator: "match",
	category: "Pokemon",
	hp: 150,
	types: ["Water"],

	description: { ja: "氷河期の 終わりに 気温が 高くなって 多くの マンムーが 姿を 消したと いわれている。" },
	stage: "Stage2",
	evolveFrom: { ja: "イノムー" },

	attacks: [
		{
			name: { ja: "フロストストーン" },
			damage: "50+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加し、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "れんぞくずつき" },
			damage: "90×",
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数×90ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568557,
				tcgplayer: 601601,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 568557 },
		},
	],
	rarity: "Uncommon",
	dexId: [473],
}

export default card
