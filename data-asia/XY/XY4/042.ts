import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "シャンデラ" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "シャンデラの 炎に 包まれると 魂が 吸い取られ 燃やされる。 抜け殻の 体 だけが 残る。" },
	stage: "Stage2",
	evolveFrom: { ja: "ランプラー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "しのせんこく" },
			effect: { ja: "このポケモンが、相手のポケモンからワザのダメージを受けてきぜつしたとき、コインを1回投げる。オモテなら、ワザを使ったポケモンをきぜつさせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "のろいのしずく" },
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "ダメカン6個を、相手のポケモンに好きなようにのせる。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564000,
				tcgplayer: 603552,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564000 },
		},
	],
	rarity: "Rare",
	dexId: [609],
}

export default card
