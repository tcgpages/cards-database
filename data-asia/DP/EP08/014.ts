import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "ベロリンガ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "ての かわりに しんちょうの ２ばい のびる ベロを つかう。べとべとの だえきが なんでも くっつけるのだ。" },
	stage: "Basic",
	level: "23",

	attacks: [
		{
			name: { ja: "したでとる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からカードを1枚引く。" },
		},
		{
			name: { ja: "たたきつける" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690695,
				tcgplayer: 609358,
			},
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690695,
				tcgplayer: 609358,
			},
		},
	],
	rarity: "None",
	dexId: [108],
}

export default card
