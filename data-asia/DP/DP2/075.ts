import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "サンドパン" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "からだを まるめて せなかから たいあたり。するどい トゲトゲが おおきな ダメージを あたえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "サンド" },
	level: 37,

	attacks: [
		{
			name: { ja: "トゲのよろい" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、自分にワザによるダメージを与えたポケモンに（このポケモンのHPがなくなっても）、ダメージカウンターを4個のせる。" },
		},
		{
			name: { ja: "どくのトゲトゲ" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "ダメージを与えるとき、すでに相手にダメージカウンターがのっているなら、相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699069,
				tcgplayer: 605881,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699069,
				tcgplayer: 605881,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [28],
}

export default card
