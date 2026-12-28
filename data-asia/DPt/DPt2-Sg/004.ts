import { Card } from "../../../interfaces"
import Set from "../DPt2-Sg"

const card: Card = {
	set: Set,
	name: { ja: "ゴウカザル四LV.X" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ゴウカザル四" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "いかくのおたけび" },
			effect: {
				ja: "自分の番に1回使える。相手のバトルポケモンを、相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ほのおのうず" },
			damage: 100,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "自分のエネルギーを2個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{ type: "holo" },
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { tcgplayer: 608777 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [392],
	suffix: "SP",
}

export default card
