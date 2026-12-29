import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ルギアEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 170,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "エアロボール" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "おたがいのバトルポケモンについているエネルギーの数×20ダメージ。" },
		},
		{
			name: { ja: "ディープハリケーン" },
			damage: "80+",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "場にスタジアムが出ているなら、70ダメージを追加。その後、そのスタジアムをトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563580,
				tcgplayer: 603944,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563580,
				tcgplayer: 603944,
			},
		},
	],
	rarity: "Double rare",
	dexId: [249],
}

export default card
