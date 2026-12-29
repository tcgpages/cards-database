import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ポリゴン2" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "わくせいかいはつようの プログラムが インストールされている。しんくうの うちゅうでも かつどうできるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポリゴン" },
	level: 39,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ダウンロード" },
			effect: {
				ja: "自分の番に1回使える。自分の手札の「サポーター」を1枚トラッシュし、そのカードの効果を、このパワーの効果として使う。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "スピードアタック" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698708,
				tcgplayer: 606783,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698708,
				tcgplayer: 606783,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [233],
}

export default card
