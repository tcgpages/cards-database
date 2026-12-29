import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "フワライド" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "からだの なかで ガスを つくったり はきだしたり することで そらを とぶ たかさを ちょうせつする。" },
	stage: "Stage1",
	evolveFrom: { ja: "フワンテ" },

	attacks: [
		{
			name: { ja: "バルーンタックル" },
			damage: 60,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
		{
			name: { ja: "つれさる" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "おたがいのバトルポケモンと、ついているすべてのカードを、それぞれの山札にもどし、山札を切る。［バトル場に次のポケモンを出すのは自分から。］" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669029,
				tcgplayer: 608823,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669029 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669029 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669029 },
		},
	],
	rarity: "Rare",
	dexId: [426],
}

export default card
