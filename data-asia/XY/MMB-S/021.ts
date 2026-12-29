import { Card } from "../../../interfaces"
import Set from "../MMB-S"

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
			type: "normal",
			thirdParty: {
				cardmarket: 792346,
				tcgplayer: 606469,
			},
		},
	],
	rarity: "None",
	dexId: [485],
}

export default card
