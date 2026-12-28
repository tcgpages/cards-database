import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ストライク" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "するどいカマで えものを きりさき いきのねを とめる。ごくまれに ハネをつかって とぶ。" },
	stage: "Basic",
	level: 25,

	attacks: [
		{
			name: { ja: "つるぎのまい" },
			cost: ["Grass"],
			effect: { ja: "次の自分の番、自分が使う「きりさく」のダメージは「60」になる。" },
		},
		{
			name: { ja: "きりさく" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678697,
				tcgplayer: 607088,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678697 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [123],
}

export default card
