import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ネンドールex" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ヤジロン" },
	suffix: "ex",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "タイプシフト" },
			effect: { ja: "このパワーは、自分の番に1回使うことができる。この番の終わりまで、このポケモンは闘ポケモンになる。" },
		},
	],

	attacks: [
		{
			name: { ja: "サイコブーム" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のエネルギー×10ダメージを追加する。" },
		},
		{
			name: { ja: "シャドークラッシュ" },
			damage: 60,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "のぞむなら、自分の超エネルギーを1個トラッシュしてよい。その場合、相手のエネルギーを1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765712 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765712 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [344],
}

export default card
