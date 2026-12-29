import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "ナマコブシ" },
	illustrator: "You Iribi",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "ビーチなど 浅い 海に 棲む。 身体から 体内器官を だして 餌を 捕ったり 敵と 戦う。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "とびだすなかみ" },
			effect: { ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けてきぜつしたとき、ワザを使ったポケモンにダメカンを6個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "れんぞくころがり" },
			damage: "30×",
			cost: ["Water"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564908,
				tcgplayer: 599245,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [771],
}

export default card
