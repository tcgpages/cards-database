import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ヒードラン" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],

	description: { ja: "火山の 洞穴に 生息。 十字の ツメを 食いこませて 壁や 天井を はい回る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はがねおとし" },
			damage: "40+",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "場にスタジアムが出ているなら、40ダメージを追加。" },
		},
		{
			name: { ja: "スチームブラスト" },
			damage: 130,
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564016,
				tcgplayer: 603582,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564016 },
		},
	],
	rarity: "Rare",
	dexId: [485],
}

export default card
