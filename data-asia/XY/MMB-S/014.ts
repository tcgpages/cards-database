import { Card } from "../../../interfaces"
import Set from "../MMB-S"

const card: Card = {
	set: Set,
	name: { ja: "メガライボルトEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Lightning"],
	stage: "MEGA",
	evolveFrom: { ja: "ライボルトEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ターボボルト" },
			damage: 110,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "自分のトラッシュから基本エネルギーを2枚選び、ベンチポケモン1匹につける。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792330,
				tcgplayer: 606474,
			},
		},
	],
	rarity: "None",
	dexId: [310],
}

export default card
