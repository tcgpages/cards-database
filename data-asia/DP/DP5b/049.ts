import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "レジスチル" },
	illustrator: "Kazuaki Aihara",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "なんまんねんも ちかの あつりょくで きたえられた きんぞくの ボディは きずひとつ つかない。" },
	stage: "Basic",
	level: 50,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "レジヒール" },
			effect: { ja: "自分の番に1回使える。自分の手札を2枚トラッシュ。その後、このポケモンのダメージカウンターを3個とる。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ローリングクロー" },
			damage: 50,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分のエネルギーを1枚トラッシュしてよい。その場合、自分のトラッシュから別のエネルギーを1枚選び、自分につける。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698427,
				tcgplayer: 606997,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698427,
				tcgplayer: 606997,
			},
		},
	],
	rarity: "Rare",
	dexId: [379],
}

export default card
