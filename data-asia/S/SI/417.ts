import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,
	name: { ja: "ザマゼンタV" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 220,
	types: ["Metal"],
	stage: "Basic",
	suffix: "V",

	abilities: [
		{
			type: "Ability",
			name: { ja: "おうじゃのかまえ" },
			effect: { ja: "自分の番に1回使えて、使ったなら、自分の番は終わる。自分の手札をすべてトラッシュし、山札を5枚引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "リベンジバースト" },
			damage: "120+",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "相手がすでにとったサイドの枚数×30ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 588127,
				tcgplayer: 596037,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [889],
}

export default card
