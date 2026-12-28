import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ムクホークFB LV.X" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ムクホークFB" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ファーストコール" },
			effect: {
				ja: "自分の番に1回使える。自分の山札の「サポーター」を1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "きりばらい" },
			damage: 40,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、ダメージを与える前に、場の「スタジアム」をトラッシュしてよい。その場合、このワザのダメージは「70」になる。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 677632 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 677632 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [398],
	suffix: "SP",
}

export default card
