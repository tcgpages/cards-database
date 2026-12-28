import { Card } from "../../../interfaces"
import Set from "../DPt-EPd"

const card: Card = {
	set: Set,
	name: { ja: "ディアルガ" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],

	description: { ja: "ディアルガの しんぞうが うごくと じかんは ながれていくと されている シンオウの でんせつ ポケモン。" },
	stage: "Basic",
	level: 73,

	attacks: [
		{
			name: { ja: "エナジーストリーム" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分のトラッシュの基本エネルギーを1枚、自分につける。" },
		},
		{
			name: { ja: "ダイヤモンドブロー" },
			damage: 100,
			cost: ["Metal", "Metal", "Metal", "Colorless"],
			effect: { ja: "次の自分の番、自分はワザを使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 678491 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678491,
				tcgplayer: 609035,
			},
		},
	],
	rarity: "None",
	dexId: [483],
}

export default card
