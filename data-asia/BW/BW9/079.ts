import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ジラーチEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ほしのみちびき" },
			effect: { ja: "この特性は、このカードを手札からベンチに出したとき、1回使える。自分の山札から「サポート」を1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
	],

	attacks: [
		{
			name: { ja: "ヒプノストライク" },
			damage: 60,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "このポケモンと相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567591,
				tcgplayer: 602740,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 567591,
				tcgplayer: 602740,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [385],
}

export default card
