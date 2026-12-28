import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ビリジオンEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 170,
	types: ["Grass"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "わかくさのかぜ" },
			effect: { ja: "このポケモンがいるかぎり、草エネルギーがついている自分のポケモン全員は、特殊状態にならない。（受けている特殊状態は、すべて回復する。）" },
		},
	],

	attacks: [
		{
			name: { ja: "エメラルドスラッシュ" },
			damage: 50,
			cost: ["Grass", "Colorless"],
			effect: { ja: "のぞむなら、自分の山札から草エネルギーを2枚選び、ベンチポケモン1匹につけてよい。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567589,
				tcgplayer: 602786,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 567589,
				tcgplayer: 602786,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [640],
}

export default card
