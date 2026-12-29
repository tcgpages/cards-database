import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ゴチム" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "まだまだ 赤ちゃん だけれど リボンに 似た 触角に 溜めた サイコパワーで 戦うこともある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "フォーチュンアイ" },
			cost: ["Psychic"],
			effect: { ja: "相手の山札を上から5枚見て、好きな順番に入れ替えて、山札の上にもどす。" },
		},
		{
			name: { ja: "ひっぱたく" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568742 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [574],
}

export default card
