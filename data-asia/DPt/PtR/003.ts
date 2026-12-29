import { Card } from "../../../interfaces"
import Set from "../PtR"

const card: Card = {
	set: Set,
	name: { ja: "ヒードラン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "かざんの ほらあなに せいそく。 じゅうじの ツメを くいこませて カベや てんじょうを はいまわる。" },
	stage: "Basic",
	level: 41,

	attacks: [
		{
			name: { ja: "のしかかり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "ほのおのうず" },
			damage: 90,
			cost: ["Fire", "Fire", "Fire", "Colorless"],
			effect: { ja: "自分の基本エネルギーを2個トラッシュ。（トラッシュできないなら、このワザは失敗。）" },
		},
	],

	weaknesses: [{ type: "Water", value: "+30" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 676419,
				tcgplayer: 607926,
			},
		},
	],
	rarity: "None",
	dexId: [485],
}

export default card
