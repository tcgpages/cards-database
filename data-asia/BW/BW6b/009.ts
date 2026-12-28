import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ドレディア" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "頭の 花飾りから 発する 香りを かぐと リラックスできるが 手入れが とても 難しい。" },
	stage: "Stage1",
	evolveFrom: { ja: "チュリネ" },

	attacks: [
		{
			name: { ja: "おんがえし" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "自分の手札が6枚になるように、山札を引く。" },
		},
		{
			name: { ja: "マジカルリーフ" },
			damage: "50+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加し、このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568406,
				tcgplayer: 601670,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568406,
				tcgplayer: 601670,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [549],
}

export default card
