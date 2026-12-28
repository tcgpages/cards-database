import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "ジュカイン" },
	illustrator: "Hiromichi Sugiyama",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "ジュプトル" },

	attacks: [
		{
			name: { ja: "すいつく" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "相手に与えたダメージぶんのダメージカウンターを、自分からとりのぞく。" },
		},
		{
			name: { ja: "リーフブレード" },
			damage: "40+",
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613637,
				cardmarket: 571033,
			},
		},
	],
	rarity: "Promo",
	dexId: [254],
}

export default card
