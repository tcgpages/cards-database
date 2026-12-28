import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "エレキブル" },
	illustrator: "Nakaoka",
	category: "Pokemon",
	hp: 100,
	types: ["Lightning"],

	description: { ja: "2ほんの しっぽの さきを あいてに おしあてて 2まんボルトいじょうの でんりゅうを ながして こうげき。" },
	stage: "Stage1",
	evolveFrom: { ja: "エレブー" },
	level: 46,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "きょうかでんあつ" },
			effect: {
				ja: "このポケモンの進化前に「エレキッド」のカードがあるなら、自分の番に何回でも使える。自分のポケモンの雷エネルギーを1個、このポケモンにつけ替える。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ギガインパクト" },
			damage: 60,
			cost: ["Lightning", "Lightning", "Lightning", "Colorless"],
			effect: { ja: "のぞむなら、自分の雷エネルギーをすべてトラッシュしてよい。その場合、このワザのダメージは「120」になる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
		},
		{ type: "holo" },
	],
	rarity: "Holo Rare",
	dexId: [466],
}

export default card
