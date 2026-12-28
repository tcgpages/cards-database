import { Card } from "../../../interfaces"
import Set from "../SC"

const card: Card = {
	set: Set,
	name: { ja: "タブンネ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "耳の 触角で 相手の 体調や タマゴから ポケモンが いつ でてくるのかも わかるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ごろごろ" },
			damage: "30×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567615,
				tcgplayer: 602864,
			},
		},
	],
	rarity: "Common",
	dexId: [531],
}

export default card
