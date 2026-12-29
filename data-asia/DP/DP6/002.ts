import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "モジャンボ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "モンジャラ" },
	level: 41,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "さいせいりょくそ" },
			effect: { ja: "ポケモンチェックのたび、このポケモンのダメージカウンターを1個とる。" },
		},
	],

	attacks: [
		{
			name: { ja: "グリーンアシッド" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを2回投げる。1回目がオモテなら、相手をこんらんにする。2回目がオモテなら、相手をどくにする。" },
		},
		{
			name: { ja: "つるをのばす" },
			damage: 60,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン2匹にも、それぞれ20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690561,
				tcgplayer: 608229,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690561,
				tcgplayer: 608229,
			},
		},
	],
	rarity: "Rare",
	dexId: [465],
}

export default card
