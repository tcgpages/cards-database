import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "カブトプス" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "カブト" },

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "げんしのまなざし" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手プレイヤーは、手札から「ポケモンのカード」を出して、バトルポケモンを進化させることができない。" },
		},
	],

	attacks: [
		{
			name: { ja: "さそってつきさす" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "のぞむなら、ダメージを与える前に、相手のベンチポケモンを1匹選び、相手のバトルポケモンと入れ替えてよい（新しく出てきたポケモンにダメージを与える）。" },
		},
		{
			name: { ja: "こうそくカマ" },
			damage: 60,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765722 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765722 },
		},
	],
	rarity: "Rare",
	dexId: [141],
}

export default card
