import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "ユキメノコ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "春が来てしまったから さようなら。" },
	stage: "Stage1",
	evolveFrom: { ja: "ユキワラシ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "つれだつ" },
			effect: { ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けてきぜつしたとき、コインを1回投げる。オモテなら、ワザを使ったポケモンをきぜつさせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ゆきのしずく" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "ダメカン4個を、相手のポケモンに好きなようにのせる。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563124,
				tcgplayer: 605466,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [478],
}

export default card
