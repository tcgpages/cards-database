import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ヤレユータン" },
	illustrator: "Shinya Komatsu",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "森の奥で 静かに 暮らす。 マントのような 紫の 毛は 歳を 重ねるほどに 長くなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はりたおす" },
			damage: 20,
			cost: ["Psychic"],
		},
		{
			name: { ja: "けんじゃのしれい" },
			damage: "60×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチの「メガシンカex」の数×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735198 },
		},
	],
	regulationMark: "J",
	rarity: "Rare",
	dexId: [765],
}

export default card
