import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ルンパッパ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "楽しい 音楽の リズムが ルンパッパの 細胞を 活性化させて パワーを 発揮するのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハスブレロ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "みわくのリズム" },
			effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ソーラーレイ" },
			damage: 80,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "自分のポケモン全員のHPを、それぞれ「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563760,
				tcgplayer: 603768,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563760,
				tcgplayer: 603768,
			},
		},
	],
	rarity: "Rare",
	dexId: [272],
}

export default card
