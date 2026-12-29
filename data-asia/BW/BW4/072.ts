import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ダークライEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 180,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "やみのころも" },
			effect: { ja: "このポケモンがいるかぎり、悪エネルギーがついている自分のポケモン全員のにげるために必要なエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ナイトスピア" },
			damage: 90,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、そのポケモンにも30ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569305,
				tcgplayer: 601372,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [491],
}

export default card
