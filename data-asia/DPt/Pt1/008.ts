import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ルンパッパ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "ハスブレロ" },
	level: 52,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ようきなうたごえ" },
			effect: {
				ja: "自分の番に1回使えて、使ったら、自分の番は終わる。次の自分の番、このポケモンが使うワザの、相手のバトルポケモンに与えるダメージは、すべて「+60」される。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "おどりくるう" },
			damage: 20,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手をこんらんにする。" },
		},
		{
			name: { ja: "ぜんりょくダンス" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手に与えたダメージぶんのダメージカウンターを、自分からとる。次の自分の番、自分は「ぜんりょくダンス」を使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678590,
				tcgplayer: 607075,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678590,
				tcgplayer: 607075,
			},
		},
	],
	rarity: "Rare",
	dexId: [272],
}

export default card
