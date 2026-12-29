import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ミロカロス" },
	illustrator: "AKIRA EGAWA",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "もっとも 美しい ポケモンとも 呼ばれ 多くの 芸術家に インスピレーションを 与えてきた。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒンバス" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ブライトヒール" },
			effect: { ja: "自分の番に1回使える。自分のポケモン全員のHPを、それぞれ「20」回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "なみのり" },
			damage: 80,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570294 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [350],
}

export default card
