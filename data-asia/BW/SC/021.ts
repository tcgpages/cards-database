import { Card } from "../../../interfaces"
import Set from "../SC"

const card: Card = {
	set: Set,
	name: { ja: "シェイミEX" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "こうごうせい" },
			cost: ["Grass"],
			effect: { ja: "自分の山札から草エネルギーを1枚選び、自分のポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "リベンジバースト" },
			damage: "30+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手がすでにとったサイドの枚数×30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567619,
				tcgplayer: 602844,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [492],
}

export default card
