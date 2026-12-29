import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "メガハガネールEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 240,
	types: ["Metal", "Fighting"],
	stage: "MEGA",
	evolveFrom: { ja: "ハガネールEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "キャニオンアックス" },
			damage: 160,
			cost: ["Metal", "Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン全員にも、それぞれ10ダメージ。[ベンチは弱点・抵抗力の計算をしない。]" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562651,
				tcgplayer: 603251,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562651 },
		},
	],
	rarity: "Double rare",
	dexId: [208],
}

export default card
