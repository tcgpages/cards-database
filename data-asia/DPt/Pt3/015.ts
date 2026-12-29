import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "テッカニン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "ツチニン" },
	level: 38,

	attacks: [
		{
			name: { ja: "せんかいひこう" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモン全員に、それぞれ10ダメージ。自分を自分のベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "パラレルドレイン" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "相手に与えたダメージぶんのダメージカウンターを、自分のポケモン1匹からとる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677540,
				tcgplayer: 607459,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677540 },
		},
	],
	rarity: "Uncommon",
	dexId: [291],
}

export default card
