import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "アンノーンJ" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "こだいぶんめいの もじに にている。 もじが さきか アンノーンが さきか せかいの ７ふしぎの ひとつ。" },
	stage: "Basic",
	level: 12,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "JUNK[ジャンク]" },
			effect: {
				ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。コインを1回投げオモテなら、自分のトラッシュの「トレーナー」を1枚、相手プレイヤーに見せてから、手札に加える。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			damage: 10,
			cost: ["Psychic"],
			effect: { ja: "相手がねむりなら、相手のねむりを回復させる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698364,
				tcgplayer: 607010,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698364,
				tcgplayer: 607010,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [201],
}

export default card
