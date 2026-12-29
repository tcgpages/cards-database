import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ラグラージ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "おおがたせんを ひっぱって およぐ パワーの もちぬし。ふとい うでの ひとふりで あいてを たたきのめす。" },
	stage: "Stage2",
	evolveFrom: { ja: "ヌマクロー" },
	level: 53,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "おしながす" },
			effect: {
				ja: "自分の番に何回でも使える。自分のベンチポケモンの水エネルギーまたは闘エネルギーを1個選び、自分のバトルポケモンにつけ替える。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "アームハンマー" },
			damage: 80,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "相手の山札のカードを上から1枚トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698679,
				tcgplayer: 606798,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698679,
				tcgplayer: 606798,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [260],
}

export default card
