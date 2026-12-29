import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ギラティナ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],
	stage: "Basic",
	level: 63,

	attacks: [
		{
			name: { ja: "オーバースラッシュ" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のポケモン全員に、それぞれ10ダメージ。" },
		},
		{
			name: { ja: "くろいはばたき" },
			damage: 20,
			cost: ["Psychic", "Psychic"],
			effect: { ja: "相手の手札から、オモテを見ないでカードを1枚選ぶ。その後、そのカードを見てから相手の山札にもどし、山札を切る。" },
		},
		{
			name: { ja: "たたきつぶす" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678638 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678638 },
		},
	],
	rarity: "Holo Rare",
	dexId: [487],
}

export default card
