import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "オコリザル" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "しせんが あっただけで おこり にげだしたら また おこり たたきのめしても まだ おこる。" },
	stage: "Stage1",
	evolveFrom: { ja: "マンキー" },
	level: 41,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "いかりのつぼ" },
			effect: { ja: "このポケモンにダメージカウンターがのっているなら、このポケモンが使うワザの、バトルポケモンに与えるダメージは、すべて「+40」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "たたきのめす" },
			damage: 50,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分をこんらんにする。コインを1回投げオモテなら、次の相手の番、このワザを受けた相手は、ワザを使えない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698630,
				tcgplayer: 606864,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698630,
				tcgplayer: 606864,
			},
		},
	],
	rarity: "Rare",
	dexId: [57],
}

export default card
