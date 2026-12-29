import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ダイノーズ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],
	stage: "Stage1",
	evolveFrom: { ja: "ノズパス" },
	level: 55,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "まけんき" },
			effect: { ja: "自分の場に「サポーター」が出ていないなら、このポケモンが使うワザの、バトルポケモンに与えるダメージは、すべて「+30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "やまわり" },
			damage: 30,
			cost: ["Metal", "Colorless"],
			effect: { ja: "自分の山札からカードを1枚引く。" },
		},
		{
			name: { ja: "ローリングアタック" },
			damage: "50+",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676214,
				tcgplayer: 607709,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 676214,
				tcgplayer: 607709,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [476],
}

export default card
