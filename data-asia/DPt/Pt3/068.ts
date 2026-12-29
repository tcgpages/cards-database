import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ダンバル" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Metal"],
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "ピットサーチ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の「スタジアム」を1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "ぶつかる" },
			damage: 10,
			cost: ["Metal"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677619,
				tcgplayer: 607372,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677619,
				tcgplayer: 607372,
			},
		},
	],
	rarity: "Common",
	dexId: [374],
}

export default card
