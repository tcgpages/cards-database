import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ヤバチャ" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 30,
	types: ["Psychic"],

	description: { ja: "残され 冷えきった 紅茶に さみしがりやな 魂が 宿り ポケモンに なったと いわれている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おちゃかい" },
			cost: ["Colorless"],
			effect: { ja: "おたがいのプレイヤーは、それぞれ山札を2枚引く。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568540 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [854],
}

export default card
