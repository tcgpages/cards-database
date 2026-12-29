import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ジュラルドン" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],

	description: { ja: "磨きあげた 金属の ような 体は 軽いうえに 硬いが 錆びやすいのが 欠点なのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "メタルシャープナー" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから鋼エネルギーを1枚選び、自分のポケモンにつける。" },
		},
		{
			name: { ja: "パワービーム" },
			damage: 110,
			cost: ["Metal", "Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570241 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [884],
}

export default card
